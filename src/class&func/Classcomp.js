import React from "react";
export class Classcomp extends React.Component {

    state = { count: 1 };
    componentDidMount() {
        console.log("Mounted")
    }
    componentDidUpdate(prevProps, prevState) {
        console.log("User updated Code");
    }
    componentWillUnmount() {
        console.log("Un Mounted")
    }
    render() {
        return (
            <div>
                <h2>Welcome to class based Component</h2>
                <p>Count is : {this.state.count}</p>
                <button
                    onClick={
                        () => {
                            this.setState({ count: this.state.count + 1 })
                        }
                    }
                >Increment</button>
            </div>
        )
    }
}