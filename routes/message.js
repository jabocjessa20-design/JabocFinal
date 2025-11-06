const express = require ('express');
const router = express.Router();

const {Message} = require ('../models');

router.post("/new", async (req, res) =>{
    try{
        const Message = react.body;
        console.log(message)
        await Message.create(message);
        res.status(200).send ({
            message: "Successfully created",
        });
        
    } catch (error)    {
        res.status(500).send ({
            message: "An error occured during adding new message",
            error,
        });
    }

})
router.get("/", async (req, res) => {
    try {
        const listofMessage = await Message.findAll();
        res.status(200).json(listofMessage);
    } catch (error) {
        res.status(500).send({
            message: "An error occured while retrieving message data",
            error,
        });
    }
});
router.put("/:react", async (req, res) => {
    try {
        const id = req.params.id;
        const { start_time, end_time, status} = req.body;
        const updateMessage = await Message.update(
            {
                start_time: start_time,
                and_time: end_time,
                status: status,
            },
           { where: { id:id}} 
        );
        res.status(200).send({
           message: "Succesfully update",
           data: updateMessage,
        });

    } catch (error) {
        res.status(500).send({
            message: "An error occured when updating message record",
           error,
           
        });
    }
});
module.exports = router;


