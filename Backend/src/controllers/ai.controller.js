
const aiService=require("../services/ai.service")

async function getDetailsController(req,res){
    const code=req.body?.code

    if(!code){
        return res.status(400).json({
            message:"input prompt requires"
        })
    }
    const output_text=await aiService(code)
    res.send(output_text)
    
}



module.exports={getDetailsController}