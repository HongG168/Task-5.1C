import { Form, TextArea } from "semantic-ui-react";

export default function ArticleForm({ value, onChange }) {
    const set = (k, v) => onChange({ ...value, [k]: v });

    return (
        <Form>
            <Form.Input
                className="wire-input"
                label="Title"
                placeholder="Enter a descriptive title"
                value={value.title}
                onChange={(e) => set("title", e.target.value)}
            />

            <Form.Input
                className="wire-input"
                label="Abstract"
                placeholder="Enter a 1-paragraph abstract"
                value={value.abstract}
                onChange={(e) => set("abstract", e.target.value)}
            />

            <Form.Field
                className="wire-textarea"
                control={TextArea}
                label="Article Text"
                placeholder="Enter a 1-paragraph abstract"
                value={value.text}
                onChange={(e) => set("text", e.target.value)}
            />

            <Form.Input
                className="wire-input"
                label="Tags"
                placeholder="Please add up to 3 tags to describe what your article is about e.g., Java"
                value={value.tags}
                onChange={(e) => set("tags", e.target.value)}
            />
        </Form>
    );
}
