import { Component, OnInit } from '@angular/core';
import { Itodo } from 'src/app/modals/todo';
import { SnakbarService } from 'src/app/services/snakbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  tododata !: Array<Itodo>
  todoeditObj !: Itodo
  constructor(
    private _snakbar : SnakbarService
  ) { }

  ngOnInit(): void {
    if(localStorage.getItem('todoArr')){
      this.tododata = JSON.parse(localStorage.getItem('todoArr') || '[]')
    }
    else{
      this.tododata = []
    }
  }

  onChecked(todo : Itodo){
    let getindex = this.tododata.findIndex((ele) => ele.todoId === todo.todoId)
    this.tododata[getindex] = todo
    localStorage.setItem('todoArr', JSON.stringify(this.tododata))
  }

  addtodo(todo : Itodo){
    this.tododata.push(todo)
    localStorage.setItem('todoArr', JSON.stringify(this.tododata))
    this._snakbar.opensnakbar(`The todoItem with id ${todo.todoId} is added successfully!!!`)
  }

  onRemove(id : number){
    let getindex = this.tododata.findIndex((ele) => ele.todoId === id)
    let todo = this.tododata.splice(getindex, 1)
    localStorage.setItem('todoArr', JSON.stringify(this.tododata))
    this._snakbar.opensnakbar(`The todoItem with id ${todo[0].todoId} is removed successfully!!!`)
  }

  geteditobj(todo :Itodo){
    this.todoeditObj = todo
  }

  onUpdatetodo(todo : Itodo){
    let getindex = this.tododata.findIndex((ele) => ele.todoId === todo.todoId)
    this.tododata[getindex] = todo
    localStorage.setItem('todoArr', JSON.stringify(this.tododata))
    this._snakbar.opensnakbar(`The todoItem with id ${todo.todoId} is updated successfully!!!`)
  }
}
