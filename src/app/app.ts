import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TweetService, Tweet } from './tweet.service';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  tweets = signal<Tweet[]>([]);
  content = '';
  editId = signal<number | null>(null);
  error = signal('');

  constructor(private tweetService: TweetService) {
    this.loadTweets();
  }

  loadTweets(): void {
    this.tweetService.list().subscribe({
      next: (tweets) => this.tweets.set(tweets),
      error: () => this.error.set('Unable to load tweets. Try refreshing.'),
    });
  }

  saveTweet(): void {
    const content = this.content.trim();
    if (!content) {
      this.error.set('Tweet content can not be empty.');
      return;
    }

    const tweet: Tweet = {
      author: 'guest',
      content,
    };

    if (this.editId()) {
      this.tweetService.update(this.editId()!, tweet).subscribe({
        next: () => this.finishSave(),
        error: () => this.error.set('Unable to update tweet.'),
      });
      return;
    }

    this.tweetService.create(tweet).subscribe({
      next: () => this.finishSave(),
      error: () => this.error.set('Unable to save tweet.'),
    });
  }

  private finishSave(): void {
    this.content = '';
    this.editId.set(null);
    this.error.set('');
    this.loadTweets();
  }

  startEdit(tweet: Tweet): void {
    this.editId.set(tweet.id ?? null);
    this.content = tweet.content;
    this.error.set('');
  }

  cancelEdit(): void {
    this.editId.set(null);
    this.content = '';
    this.error.set('');
  }

  deleteTweet(id: number | undefined): void {
    if (!id) {
      return;
    }
    this.tweetService.delete(id).subscribe({
      next: () => this.loadTweets(),
      error: () => this.error.set('Unable to delete tweet.'),
    });
  }
}
