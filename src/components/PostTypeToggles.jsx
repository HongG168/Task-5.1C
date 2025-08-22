import { Form } from "semantic-ui-react";

export default function PostTypeToggle({ value, onSelect }) {
    return (
        <div className="inline-radios">
            <label className="lbl">Select Post Type:</label>
            <Form>
                <Form.Group inline style={{ margin: 0 }}>
                    <Form.Radio
                        label="Question"
                        value="question"
                        checked={value === "question"}
                        onChange={() => onSelect("question")}
                    />
                    <Form.Radio
                        label="Article"
                        value="article"
                        checked={value === "article"}
                        onChange={() => onSelect("article")}
                    />
                </Form.Group>
            </Form>
        </div>
    );
}
