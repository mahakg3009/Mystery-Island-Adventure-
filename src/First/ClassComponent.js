//important
import React, { Component } from 'react'
// import '../First/External.css';
import style from "../First/External.module.css";
export class ClassComponent extends Component {
    constructor(){
        super();
        this.state={
            count:0
        } 
     }
     handleIncrement=()=>{
        this.setState({count:this.state.count+1})
     }
     handleDecrement=()=>{
        this.setState({count:this.state.count-1})
     }
  render() {
    return (
      // <div id='container'>
      <div className={style.container}>
        <h1>{this.state.count}</h1>
        <button onClick={this.handleIncrement}>Increment</button>
        <button onClick={this.handleDecrement}>Decrement</button>
      </div>
    )
  }
}

export default ClassComponent

