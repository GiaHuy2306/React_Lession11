import { Component } from "react";

interface StatusState {
    theme: "light" | "dark";
    language: "english" | "vietnamese";
}

export default class Status extends Component <object, StatusState> {
    constructor (props: object) {
        super(props);
        this.state = {
            theme: "dark",
            language: "vietnamese"
        };
    }

    render () {
        const {theme, language} = this.state;

        const statusStyle = {
            backgroundColor: theme === "light" ? "#fff" : "#000",
            color: theme === "light" ? "#000" : "#fff",
            padding: "20px",
            margin: "10px",
            border: "1px solid #ccc"

        };

        const themeText = theme === "light" ? "Sáng": "Tối";
        const languageText = language === "english" ? "English" : "Tiếng Việt"
        return (
            <div style = {statusStyle}>
                <h3>Nền: {themeText}</h3>
                <h3>Ngôn ngữ: {languageText}</h3>
            </div>
        )
    }
}