import { Component } from "react"
interface nameProps {
    name: string,
}

export default class Name extends Component <object, nameProps> {
    constructor (props: object) {
        super(props);
        this.state = {
            name: "Nguyễn Minh Sơn",
        };
    }
    render() {
        return (
            <div>
                <h1>Họ và tên: {this.state.name}</h1>
            </div>
        )
    }
}
