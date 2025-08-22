import { Form, TextArea } from "semantic-ui-react";

export default function QuestionForm({ value, onChange }) {
    const set = (k, v) => onChange({ ...value, [k]: v });

    return (
        <Form>
            <Form.Input
                className="wire-input"
                label="Title"
                placeholder="Start your question with how, what, why, etc."
                value={value.title}
                onChange={(e) => set("title", e.target.value)}
            />

            <Form.Field
                className="wire-textarea"
                control={TextArea}
                label="Describe your problem"
                placeholder=""
                value={value.text}
                onChange={(e) => set("text", e.target.value)}
            />

            <Form.Input
                className="wire-input"
                label="Tags"
                placeholder="Please add up to 3 tags to describe what your question is about e.g., Java"
                value={value.tags}
                onChange={(e) => set("tags", e.target.value)}
            />
        </Form>
    );
}
