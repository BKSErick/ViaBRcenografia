export const Logo = ({ variant = 'dark' }) => (
  <div className="flex items-center">
    <img
      src="/assets/LogocertoVIA.svg"
      alt="Via BR Cenografia"
      className="h-9 md:h-10 w-auto"
      style={
        variant === 'white'
          ? { filter: 'brightness(0) invert(1)' }
          : variant === 'orange'
          ? { filter: 'brightness(0) saturate(100%) invert(48%) sepia(89%) saturate(2476%) hue-rotate(7deg) brightness(100%) contrast(103%)' }
          : { filter: 'brightness(0)' }
      }
    />
  </div>
)
