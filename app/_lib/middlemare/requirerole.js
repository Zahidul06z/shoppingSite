import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

const requireRoles = (roles) => {

    
 
    return async (req) => {
        
        const {session} = await getServerSession(authOptions)

      if (!session?.user || !roles.includes(session?.user?.role)) {
        return NextResponse.status(403).json({ message: "Forbidden" });
      }
    //   return null
    };
};

export default requireRoles
  