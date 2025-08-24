import jwt from "jsonwebtoken";

// Middleware funciton to decode jwt token to clerkId
const authUser = async (req, res, next) => {
  try {
    const { token } = req.headers;

    console.log("token :>> ", token);

<<<<<<< HEAD
        // getting token from headers
        const { token } = req.headers;
        // checking token availability
        if (!token) {
            return res.json({ success: false, message: 'Not Authorized Login Again' })
        }

        // decoding JWT token
        const token_decode = jwt.decode(token)

        // getting clerkId from decoded token
        req.body.clerkId = token_decode.clerkId
        next()

    } catch (error) {
        console.log(error.message)
        res.json({ success: false, message: error.message })
=======
    if (!token) {
      return res.json({
        success: false,
        message: "Not Authorized Login Again",
      });
>>>>>>> 4f72bd1 (Initial commit: added Clerk & Razorpay API code)
    }

    const token_decode = jwt.decode(token);
    req.body.clerkId = token_decode.clerkId;
    next();
  } catch (error) {
    console.log("error :>> ", error.message);
    res.json({ success: false, message: error.message });
  }
};

export default authUser;