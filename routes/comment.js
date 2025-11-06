const {Comment} = requier ('../models');

router.post("/new", async (req, res) =>{
    try{
        const comment = req.body;
        console.log(comment)
        await   Comment.create(comment);
        res.status(200).send({
            message: "Successfully created",
        });
    
    } catch (error)   {
        res.status(500).send ({
            message: "An error occured during adding new comment",
            error,
        });
    }

})
router.get("/", async (req, res) => {
    try {
        const listofComment = await Comment.findAll();
        res.status(200).json(listofComment);
        } catch (error) {
            res.status(500).send({
                message: "An error occured while retrieving comment data.",
                error,
            });
        }
});
router.put("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const { start_time, end_time, status} = req.body;
        const updateComment = await Comment.update(
            {
                start_time: start_time,
                end_time: end_time,
                status: status,
           },
           { where: { id:id }}
        );
        res.status(200).send({
            message: "Succesfully update",
            data: updatecomment,
        });
        
         } catch (error) {
            res.status(500).send({
                message: "An error occured when updating comment record.",
                error,

            });
         }
});
module.exports = router;
