import mongoose from "mongoose";

/**
 * - job description schema : String
 * - resume text : String
 * - Self description : String
 * 
 * - matchScore : Number
 * - goodAt : [{skill:"",reason:""}]
 * - needsPractice : [{skill:"",suggestion:""}]
 * 
 */


const goodAtSchema = new mongoose.Schema({
    skill : {
        type:String,
        required : [true,"Skill is required"],
    },
    reason : {
        type:String,
        required:[true,"Reason is required"]
    }
},{_id: false})

const needsPracticeSchema = new mongoose.Schema({
    skill : {
        type:String,
        required : [true,"Skill is required"],
    },
    suggestion : {
        type:String,
        required:[true,"Suggestion is required"]
    }
},{
    _id:false
})


const interviewReportSchema = new mongoose.Schema({
    jobDescription : {
        type : String,
        required: [true,"Job description is required"]
    },
     selfDescription : {
        type : String,
        required: [true,"Self description is required"]
    },
    resume : {
        type:String,
    },
    matchScore : {
        type:Number,
        min:0,
        max:100
    },
    goodAt : [goodAtSchema],
    needsPractice : [needsPracticeSchema],
    user : {
        type:mongoose.Schema.Types.ObjectId,
        ref:"users"
    },
    title:{
        type:String,
        required:[true,"Job Title is required"],
    }
}, {
    timestamps:true
})

const interviewReportModel = mongoose.model("InterviewReport",interviewReportSchema);

export default interviewReportModel;
