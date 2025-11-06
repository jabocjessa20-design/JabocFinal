module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define("User", {
        Username: {
            type: DataTypes.Date,
            allowNull: false,
        },
        email: {
            Type: DataTypes.Date,
            allowNull: false,

        },
        password: {
            Type: DataTypes.Date,
            allowNull: false,

        },
    });

    User.associate = (models) => {
        User.hasMany(models.POST);
        User.hasMany(models.Message);
    };
    
    return User;
};