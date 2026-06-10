import { Component, inject, Input } from '@angular/core';
import { Tasks } from './task.model';
import { Card } from '../../shared/card/card';
import { DatePipe } from '@angular/common';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-task',
  imports: [Card, DatePipe],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  @Input() task!: Tasks;
  private taskService = inject(TasksService);

  onComplete(){
    this.taskService.removeTask(this.task.id);
  }
}
