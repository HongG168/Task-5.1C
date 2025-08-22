import { useMemo, useState } from "react";
import { Container, Segment, Divider, Button } from "semantic-ui-react";
import PostTypeToggle from "../components/PostTypeToggles";
import QuestionForm from "../components/QuestionForm";
import ArticleForm from "../components/ArticleForm";

export default function NewPostPage() {
    const [type, setType] = useState("question");
    const [data, setData] = useState({
        title: "",
        abstract: "",
        text: "",
        tags: "",
    });

    const isValid = useMemo(() => {
        if (!data.title.trim()) return false;
        if (type === "question") return !!data.text.trim();
        if (type === "article")
            return !!data.abstract.trim() && !!data.text.trim();
        return false;
    }, [type, data]);

    const handlePost = () => {
        console.log("Pretend submit:", { type, data });
        alert(
            "This task does not save to a backend. Check the console for the payload!"
        );
    };

    return (
        <Container className="container-narrow">
            <Segment padded="very" className="app-card">
                {/* Top title bar */}
                <div className="title-bar">New Post</div>

                <PostTypeToggle value={type} onSelect={setType} />
                {/* Grey section bar */}
                <div className="section-bar">
                    What do you want to ask or share
                </div>

                <div className="section-note">
                    This section is designed based on the type of the post. It
                    could be developed by conditional rendering.{" "}
                    <em>
                        {type === "question"
                            ? "For post a question, the following section would be appeared."
                            : "For post an article, the following section would be appeared."}
                    </em>
                </div>
                {type === "question" && (
                    <QuestionForm value={data} onChange={setData} />
                )}
                {type === "article" && (
                    <ArticleForm value={data} onChange={setData} />
                )}
                <Divider hidden />

                <div className="actions">
                    <Button
                        className="btn-post"
                        disabled={!isValid}
                        onClick={handlePost}
                    >
                        Post
                    </Button>
                </div>
            </Segment>
        </Container>
    );
}
