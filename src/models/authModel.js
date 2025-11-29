const mongoose=require('mongoose')

const authSchema= mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    role: {
        type: String,
        enum: ['user', 'admin'], // Sirf ye 2 values allowed hain
        default: 'user'
      }
},{
    timestamps:true,  // CreatedAt aur UpdatedAt khud add ho jayega
    versionKey: false  // ✅ disables __v field
})
const AuthModel= mongoose.model('auth', authSchema)
module.exports= AuthModel

