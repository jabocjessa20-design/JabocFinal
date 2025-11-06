const express = require ('express');
const router = express.Router();

const {Like} = require ('../models');

router.post("/new", async (req, res) =>{
    try{
        const Like = req.body;
        console.log(like)
        await Like.create(like);
        res.status(200).send ({
            message: "Successfully created",
        });
        
    } catch (error)    {
        res.status(500).send ({
            message: "An error occured during adding new like",
            error,
        });
    }

})
router.get("/", async (req, res) => {
    try {
        const listotLike = await Like.findAll();
        res.status(200).json(listofLike);
    } catch (error) {
        res.status(500).send({
            message: "An error occured while retrieving like data",
            error,
        });
    }
});
router.put("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const { start_time, end_time, status} = req.body;
        const updateLike = await Like.update(
            {
                start_time: start_time,
                and_time: end_time,
                status: status,
            },
           { where: { id:id}} 
        );
        res.status(200).send({
           message: "Succesfully update",
           data: updateLike,
        });

    } catch (error) {
        res.status(500).send({
            message: "An error occured when updating like record",
           error,
           
        });
    }
});
module.exports = router;


           