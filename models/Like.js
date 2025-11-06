module.experts = (sequelize, DataType) => {
    const Like = sequelize.define("Like", {

    });

    Like.associate = (models) => {
        Like.belongsTo(models.like);
    };

    return Like;

};
