
import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import GoogleProvider from 'next-auth/providers/google'
import bcrypt from 'bcryptjs'
import User from '@/app/_lib/models/userModel'
import dbConnect from '@/app/_lib/db/dbConnect'

export const authOptions = {
  providers: [
    // ✅ Google OAuth
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),

    // ✅ Credentials login
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email and password are required')
        }

        try {
          await dbConnect()

          // Find user by email
          const user = await User.findOne({ email: credentials.email })

          if (!user) {
            throw new Error('No user found with this email')
          }

          // Compare password
          const isMatch = await bcrypt.compare(credentials.password, user.password)
          if (!isMatch) {
            throw new Error('Invalid password')
          }

          // Return safe user object
          return {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            role: user.role
          }
        } catch (error) {
          console.error('Authentication error:', error)
          throw new Error('Authentication failed')
        }
      }
    })
  ],

  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  jwt: {
    maxAge: 30 * 24 * 60 * 60,
  },

  callbacks: {
    async jwt({ token, user, account }) {
      // First time JWT callback is run, add user info
      if (user) {
        token.id = user.id
        token.role = user.role || 'user'
      }

      // If using Google OAuth
      if (account?.provider === 'google') {
        // Ensure user exists in DB
        await dbConnect()
        let dbUser = await User.findOne({ email: token.email })

if (!dbUser) {
  dbUser = await User.create({
    name: token.name,
    email: token.email,
    password: "google_oauth_no_password",
    // role: 'user',
    // provider: 'google',
  });
}


        token.id = dbUser._id.toString()
        token.role = dbUser.role
      }

      return token
    },

    async session({ session, token }) {
      if (token) {
        session.user.id = token.id
        session.user.role = token.role
      }
      return session
    }
  },

  pages: {
    signIn: '/auth/signin',
    error: '/auth/error',
  },

  secret: process.env.NEXTAUTH_SECRET,
}

// ✅ App Router export (Next.js 13+)
const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }
