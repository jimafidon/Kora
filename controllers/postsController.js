import Post from "../models/posts.js";

export const getAllPosts = async (req, res) => {
    try{
    const posts = await Post.find().sort({ createdAt: -1 });
    res.render("index", { posts });
    } catch (error){
        console.error("Error Loading Homepage", error);
        res.status(400).send("Error Loading Page");
    }
}

export const createPost = async (req, res) => {
    try{
        const { content, author } = req.body;
        await Post.create({ content, author });
        res.redirect("/");
    } catch (error) {
        console.error("Error creating post:", error);
        res.status(400).send("Error creating post");
    }
}

export const updatePost = async (req, res) => {
    try{
        const { id } = req.params;
        const updates = req.body;

        const updatePost = await Post.findByIdAndUpdate(
            id, 
            updates, 
            { new: true}
        );

        if (!updatePost){
            return res.status(404).send("please enter a valid post id");
        }

        res.redirect("/posts");
    }   catch (error){
        console.error("Error updating post:", error);
        res.status(400).send("please enter a valid post id");
    }
};