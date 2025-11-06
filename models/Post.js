module.exports = (sequelize, DataTypes) => {
    const Post = sequelize.define("Post", {
        content: {
            type: DataTypes.Date,
            allowNull: false,
        },
        created_at: {
            Type: DataTypes,Date,
            allowNull: false,

        },
    });


    Post.associate = (models) => {
        Post.hasMany(models.Comment);
        Post.hasMany(models.Like);

    };
    
    return Post;
};