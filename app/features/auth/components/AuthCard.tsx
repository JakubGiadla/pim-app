import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
  CardAction,
  CardContent
} from "@/components/ui/card"

export default function AuthCard({
    title,
    description,
    corner,
    footer,
    children
        }: {
        title: string,
        description: string,
        corner?: React.ReactNode,
        footer?: React.ReactNode,
        children: React.ReactNode
    }){
    return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>
          {description}
        </CardDescription>
        <CardAction>
          {corner}
        </CardAction>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
      <CardFooter className="flex-col gap-2">
        {footer}
      </CardFooter>
    </Card>
  )
}