"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase-browser";

export default function LoginPage() {
  const [email, setEmail] = useState("");

  const signIn = async () => {
    const { error } = await supabase.auth.signInWithOtp({
      email,
    });

    if (error) {
      alert("Error sending email");
      console.error(error);
    } else {
      alert("Check your email for login link");
    }
  };

  return (
    <div>
      <h1>Login</h1>

      <input
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={signIn}>Send Magic Link</button>
    </div>
  );
}