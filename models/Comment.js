module.exports = (sequelize,DataTypes)=> {
    const Comment = sequelize.define("Comment", {
        
        text: {
             type: DataTypes.STRING,
            allowNull: false
        },
        created_at:{
             type: DataTypes.DECIMAL(10, 2),
            allowNull: false
       
        },
    });
     Comment.associate = (models) => {
        Comment.belongsTo(models.Post);
    };
    
    return Comment;
};
