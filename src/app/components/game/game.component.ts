import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Choice {
  text: string;
  nextIndex?: number;
  healthChange?: number;
}

interface Question {
  text: string;
  choices: Choice[];
}

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './game.component.html',
  styleUrls: ['./game.component.css']
})
export class GameComponent {
  questions: Question[] = [
    {
      text: 'You wake up in a mysterious forest. What will you do?',
      choices: [
        { text: 'Go left', nextIndex: 1, healthChange: -10 },
        { text: 'Go right', nextIndex: 2, healthChange: -5 },
        { text: 'Move forward', nextIndex: 3, healthChange: -15 }
      ]
    },
    {
      text: 'You encounter a wild animal!',
      choices: [
        { text: 'Fight it', nextIndex: 4, healthChange: -30 },
        { text: 'Run away', nextIndex: 3, healthChange: -5 }
      ]
    },
    {
      text: 'You find a river. What now?',
      choices: [
        { text: 'Drink water', nextIndex: 4, healthChange: +10 },
        { text: 'Follow the river', nextIndex: 5, healthChange: -5 }
      ]
    },
    {
      text: 'You meet a traveler who offers help.',
      choices: [
        { text: 'Accept help', nextIndex: 5, healthChange: +20 },
        { text: 'Ignore him', nextIndex: 4, healthChange: -10 }
      ]
    },
    {
      text: 'You reach a cave filled with treasure!',
      choices: [
        { text: 'Take the treasure', nextIndex: -1, healthChange: +30 },
        { text: 'Leave it', nextIndex: -1, healthChange: 0 }
      ]
    },
    {
      text: 'You find your way out of the forest — freedom!',
      choices: [
        { text: 'Celebrate', nextIndex: -1, healthChange: +10 }
      ]
    }
  ];

  questionIndex = 0;
  health = 100;
  showResult = false;
  resultMessage = '';

  choose(choice: Choice) {
    this.health += choice.healthChange || 0;

    if (this.health <= 0) {
      this.showResult = true;
      this.resultMessage = 'You lost all your health! Game Over 😢';
      return;
    }

    if (choice.nextIndex === -1) {
      this.showResult = true;
      this.resultMessage = 'You completed your journey! 🎉';
      return;
    }

    this.questionIndex = choice.nextIndex ?? 0;
  }

  restart() {
    this.health = 100;
    this.questionIndex = 0;
    this.showResult = false;
    this.resultMessage = '';
  }
}
