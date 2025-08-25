import { Button } from 'antd';
import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

type ButtonProps = {
   
  children: ReactNode;
  backgroundColor?: string;
  borderColor?: string;
  textColor?: string;
  fontSize?: string;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  [key: string]: any;
};

export const ButtonComponent = ({
   
  children,
  backgroundColor ="#EE9BA2",
  borderColor='transparent',
  textColor="white",
  fontSize="16px",
  className,
  style,
  onClick,
}: ButtonProps) => {
  return (
    <Button
    
      onClick={onClick}
      style={{
        
        backgroundColor,
        color: textColor,
        borderColor,
        fontFamily:"inter",
        fontSize,
        fontWeight: 500,
        padding:"32px 20px",
        borderRadius:"9999px",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        
        ...style,
      }}
      className={cn("hover:scale-105",className)}
    >
      {children}
    </Button>
  );
};

// className={cn("bg-pink5 font-inter font-medium text-center px-8 py-5 transition-all duration-300", className)}
