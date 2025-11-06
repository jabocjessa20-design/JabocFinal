const express = require ('express');
const router = express.Router();

const {Post} = require ('../models');

router.post("/new", async (req, res) =>{
    try{
        const Post = react.body;
        console.log(post)
        await Post.create(post);
        res.status(200).send ({
            message: "Successfully created",
        });
        
    } catch (error)    {
        res.status(500).send ({
            message: "An error occured during adding new post",
            error,
        });
    }

})
router.get("/", async (req, res) => {
    try {
        const listotPost = await Post.findAll();
        res.status(200).json(listofPost);
    } catch (error) {
        res.status(500).send({
            message: "An error occured while retrieving post data",
            error,
        });
    }
});
router.put("/:react", async (req, res) => {
    try {
        const id = req.params.id;
        const { start_time, end_time, status} = req.body;
        const updatePost = await Post.update(
            {
                start_time: start_time,
                and_time: end_time,
                status: status,
            },
           { where: { id:id}} 
        );
        res.status(200).send({
           message: "Succesfully update",
           data: updatePost,
        });

    } catch (error) {
        res.status(500).send({
            message: "An error occured when updating post record",
           error,
           
        });
    }
});
module.exports = router;

