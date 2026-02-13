// import NextAuth from "next-auth";
// import CredentialsProvider from "next-auth/providers/credentials";
// import axios from "axios";

// const handler = NextAuth({
//   providers: [
//     CredentialsProvider({
//       name: "Credentials",
//       credentials: {
//         email: { label: "Email", type: "text" },
//         password: { label: "Password", type: "password" },
//       },
//       async authorize(credentials) {
//         try {
//           const { data } = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin", {
//             email: credentials?.email,
//             password: credentials?.password,
//           });

//           if (data.message === "success") {
           
//             return { 
//               id: data.user._id, 
//               name: data.user.name, 
//               email: data.user.email, 
//               token: data.token 
//             };
//           }
//           return null;
//         } catch (error) {
//           console.error("Auth Error:", error);
//           return null;
//         }
//       },
//     }),
//   ],

//   callbacks: {
//     async jwt({ token, user }: any) {
//       if (user) {
        
//         token.id = user.id || user._id || user.data?.user?._id;
//         token.token = user.token;
//       }
//       return token;
//     },
//     async session({ session, token }: any) {
//       if (session.user) {
//         session.user.id = token.id;
//         session.token = token.token;
//       }
//       return session;
//     },
//   },

//   session: {
//     strategy: "jwt",
//     maxAge: 30 * 24 * 60 * 60,
//   },
//   pages: {
//     signIn: "/Login",
//   },
//   secret: process.env.NEXTAUTH_SECRET || "any-secret-string",
// });

// export { handler as GET, handler as POST };





















import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import axios from "axios";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          // استخدمنا هنا المتغير من ملف الـ .env
          const { data } = await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/signin`, {
            email: credentials?.email,
            password: credentials?.password,
          });

          if (data.message === "success") {
            return { 
              id: data.user._id, 
              name: data.user.name, 
              email: data.user.email, 
              token: data.token 
            };
          }
          return null;
        } catch (error) {
          console.error("Auth Error:", error);
          return null;
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }: any) {
      if (user) {
        // حافظنا على الـ ID عشان صفحة Allorders
        token.id = user.id || user._id;
        token.token = user.token;
      }
      return token;
    },
    async session({ session, token }: any) {
      if (session.user) {
        session.user.id = token.id;
        session.token = token.token;
      }
      return session;
    },
  },

  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },
  pages: {
    signIn: "/Login",
  },
  // هنا الربط الرسمي والآمن بملف الـ .env
  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };