import mongoose from "mongoose";

const UserLibrary = new mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required : true,
    },
    wallpaper : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Wallpaper',
        required : true,
    }
},{
    timestamps :true,
});

UserLibrary.index(
    {user : 1, wallpaper : 1},
    {unique : true},
);

const Library = mongoose.model('Lirary',UserLibrary);

export default Library;