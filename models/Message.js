module.exports = (sequelize, DataTypes) => {
    const Message = sequelize.define('Message', {
        title: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: { 
                len: [1, 255] 
            }
        },
        content: {
            type: DataTypes.TEXT,
            allowNull: false,
            validate: { 
                len: [1, 2000] 
            }
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'Users',
                key: 'id'
            }
        }
    });

    return Message;
};