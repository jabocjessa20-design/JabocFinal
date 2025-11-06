module.exports = (sequelize, DataTypes) => {
    const Message = sequelize.define("Message", {
        content: {
            type: DataTypes.Date,
            allowNull: false,
        },
        sent_at: {
            Type: DataTypes,Date,
            allowNull: false,
        },
    });

    Message.associate = (models) => {
        Message.belongsTo(models.User)
        
    };
    
    return Message;
};