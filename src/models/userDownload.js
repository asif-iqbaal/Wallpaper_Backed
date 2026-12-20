import mongoose from "mongoose";

const UserDownload = new mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required : true,
    },
    wallpaper : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Wallpaper',
        required : true
    },
},{
    timestamps : true,
});

UserDownload.index(
    {user : 1 , wallpaper : 1},
    {unique : true},
);

const Download = mongoose.model('Download', UserDownload);

export default Download;