import mongoose from "mongoose";

const WallpaperSchema = new mongoose.Schema({

    name: {
        type : String,
        required : true,
        trim : true,
    },
    imageUrl : {
        type : String,
        required : true,
    },
    category : {
        type : String,
        required : true,
        trim : true,
    },
    tag : {
        type : [String],
        default : []
    }
},{
    timestamps : true,
});

const Wallpaper = mongoose.model('Wallpaper', WallpaperSchema);

export default Wallpaper;