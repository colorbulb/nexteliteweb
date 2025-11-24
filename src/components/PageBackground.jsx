export default function PageBackground({ backgroundImage }) {
  if (!backgroundImage) return null
  
  return (
    <div 
      className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
      style={{ 
        backgroundImage: `url(${backgroundImage})`,
        opacity: 0.3
      }}
    />
  )
}

