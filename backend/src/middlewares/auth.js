
function authenticate(req,res,next){
    const authHeader = req.headers['Authorization']
    console.log({authHeader});
    const token = authHeader && authHeader.split(' ')[1]
    console.log({token});
    if(!token){
        return res.satus(401).json({message:'Accès refusé ou token manquant'})
    }


}

module.exports = authenticate