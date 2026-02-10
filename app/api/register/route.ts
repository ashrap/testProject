// app/api/users/route.js
import { NextResponse } from "next/server";
import { db } from "../../../lib/firebase";
//import { auth } from "../../../lib/firebase";
import { collection, addDoc } from "firebase/firestore";



export async function POST(req: Request) {
  try {
    const user = await req.json(); // { name, age }
    console.log(user)
    console.log("Writing to Firestore:", {
      name: user.name,
      age: user.age,
    });

    const parsetAge = Number(user.age);

    if (!user.name || !Number.isFinite(parsetAge)) {
        return NextResponse.json(
          { error: "Invalid input" },
          { status: 400 }
        );
    }


    const docRef = await addDoc(collection(db, "users"), {
      name: user.name,
      age: parsetAge,
    });


    return NextResponse.json({ id: docRef.id, ...user });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
} 
