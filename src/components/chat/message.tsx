"use client";

import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

type MessageProps = {
  message: {
    id: string;
    sender: { id: string; name: string; avatar: string };
    text?: string;
    timestamp: number;
    media?: { type: 'image' | 'video'; url: string };
  };
  isCurrentUser: boolean;
};

export default function Message({ message, isCurrentUser }: MessageProps) {
  return (
    <div
      className={cn(
        'flex items-end gap-3',
        isCurrentUser ? 'justify-end' : 'justify-start'
      )}
    >
      {!isCurrentUser && (
        <Avatar className="h-8 w-8">
          <AvatarImage src={message.sender.avatar} alt={message.sender.name} data-ai-hint="person" />
          <AvatarFallback>{message.sender.name.charAt(0)}</AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          'max-w-xs md:max-w-md lg:max-w-lg flex flex-col',
          isCurrentUser ? 'items-end' : 'items-start'
        )}
      >
        <Card
          className={cn(
            'rounded-2xl p-0',
            isCurrentUser
              ? 'rounded-br-lg bg-primary text-primary-foreground'
              : 'rounded-bl-lg bg-secondary text-secondary-foreground'
          )}
        >
          <CardContent className="p-3">
             {message.media && (
                <div className="mb-2">
                    <Image
                    src={message.media.url}
                    alt="Uploaded media"
                    width={300}
                    height={200}
                    className="rounded-lg object-cover"
                    data-ai-hint="abstract background"
                    />
                </div>
            )}
            {message.text && <p className="text-sm leading-snug">{message.text}</p>}
          </CardContent>
        </Card>
        <p className="mt-1 text-xs text-muted-foreground">
            {format(new Date(message.timestamp), 'p')}
        </p>
      </div>
      {isCurrentUser && (
        <Avatar className="h-8 w-8">
          <AvatarImage src={message.sender.avatar} alt={message.sender.name} data-ai-hint="avatar" />
          <AvatarFallback>{message.sender.name.charAt(0)}</AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
