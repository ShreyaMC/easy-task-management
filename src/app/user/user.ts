// Using Signals
// import { Component, computed, signal } from '@angular/core';
// import { DUMMY_USERS } from '../dummy-users';

// const RandomIndex = Math.floor(Math.random() * DUMMY_USERS.length);

// @Component({
//   selector: 'app-user',
//   imports: [],
//   templateUrl: './user.html',
//   styleUrl: './user.css',
// })

// export class User {
//   selectedUser = signal(DUMMY_USERS[RandomIndex]);
//   imagePath = computed(() => 'assets/users/' + this.selectedUser().avatar)

//   // using input signals
//   // name = input.required<string>();
//   // avatar = input.required <string>();

//   // imagePath = computed(()=> {return 'assets/users/' + this.avatar()});

//   // select = output<string>();

//   onSelectUser(){
//     const RandomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
//     this.selectedUser.set(DUMMY_USERS[RandomIndex]);
//      console.log('User selected',this.selectedUser);
//   }
// }


import { Component, EventEmitter, Input, Output } from '@angular/core';
import { UserType } from './user.model';
import { Card } from '../shared/card/card';

// type UserType = {
//   id: string;
//   name: string;
//   avatar: string;
// }

@Component({
  selector: 'app-user',
  imports: [Card],
  templateUrl: './user.html',
  styleUrl: './user.css',
})

export class User {
  // @Input({required: true}) name!: string;
  // @Input({required: true}) avatar!: string;
  // @Input({required: true}) id!: string;
  @Input({required: true}) user!: UserType;
  @Input({required: true}) selected!: boolean;
  @Output() select = new EventEmitter<string>();


  get imagePath() {
    return 'assets/users/' + this.user.avatar;
  } 

  onSelectUser(){
    this.select.emit(this.user.id);
  }
}



