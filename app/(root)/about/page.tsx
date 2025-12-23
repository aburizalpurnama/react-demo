import React from 'react'

const About = () => {
  throw new Error('ops error here')
  return (
    <div>About</div>
  )
}

// this is an example of static config-based metadata
export const metadata = {
  title: 'About | Next.js',
  description: `It's the contact page`,
  // ...
}

// this is an example of dynamic config-based metadata
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  // manfaatkan params untuk mendapatkan dynamic data
  const { id } = await params

  return {
    title: 'About | Next.js',
    description: `This is a contact page ${id}`
  }
}

export default About