module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define('User', {
        firstName: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                len: [1, 255]
            }
        },
        lastName: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: { 
                len: [1, 255] 
            }
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: { 
                isEmail: true 
            }
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: { 
                len: [8, 255] 
            }
        },
        isMember: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        },
        isAdmin: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        }
    });

    return User;
};
