import {hash} from 'bcrypt';
export const generateHash = async (planeText,saltRound=Number(process.env.SALT.ROUND)) => {
    //خليتها function
    return hash(planeText,saltRound);
}