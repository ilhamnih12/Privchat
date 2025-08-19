"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { Loader2, Camera, User } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { aiPoweredSignup } from "@/ai/flows/ai-powered-signup";
import { Card, CardContent } from "@/components/ui/card";

const formSchema = z.object({
  username: z.string().min(2, {
    message: "Username must be at least 2 characters.",
  }).max(20, { message: "Username must be 20 characters or less."}),
  selfie: z.custom<File>((v) => v instanceof File, {
    message: "A selfie is required for verification.",
  }),
});

export function SignUpForm() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [selfiePreview, setSelfiePreview] = React.useState<string | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      selfie: undefined,
    },
  });

  const handleSelfieChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      form.setValue("selfie", file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelfiePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    try {
      const reader = new FileReader();
      reader.readAsDataURL(values.selfie);
      reader.onloadend = async () => {
        const base64data = reader.result as string;
        
        const result = await aiPoweredSignup({
          username: values.username,
          photoDataUri: base64data,
        });

        if (result.isVerified) {
          toast({
            title: "Sign Up Successful",
            description: result.verificationMessage,
          });
          router.push("/chat");
        } else {
          throw new Error(result.verificationMessage || "AI verification failed.");
        }
      };
      reader.onerror = () => {
         throw new Error("Failed to read the selfie file.");
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Sign Up Failed",
        description: error.message || "An unexpected error occurred.",
      });
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="Choose a unique username" {...field} className="pl-10"/>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="selfie"
              render={() => (
                <FormItem>
                  <FormLabel>Selfie Verification</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        id="selfie"
                        type="file"
                        accept="image/*"
                        capture="user"
                        onChange={handleSelfieChange}
                        className="hidden"
                      />
                      <label
                        htmlFor="selfie"
                        className="cursor-pointer"
                      >
                        <Card className="aspect-video w-full flex flex-col items-center justify-center border-2 border-dashed hover:border-primary transition-colors">
                          {selfiePreview ? (
                            <Image
                              src={selfiePreview}
                              alt="Selfie preview"
                              width={400}
                              height={225}
                              className="object-cover w-full h-full rounded-md"
                            />
                          ) : (
                            <div className="text-center text-muted-foreground">
                              <Camera className="mx-auto h-12 w-12 mb-2" />
                              <p>Click to take a selfie</p>
                              <p className="text-xs">This helps us verify your identity.</p>
                            </div>
                          )}
                        </Card>
                      </label>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                "Create Account"
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
