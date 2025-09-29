import React, { Component } from 'react'

export class Welcome extends Component {
    constructor(data){
        super(data);

        this.data={
            count:0
        }
    }
  render() {
    return (
      <div>
        <h1>{this.data.count}</h1>
        </div>
    )
  }
}

export default Welcome

