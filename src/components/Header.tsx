import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MenuIcon } from "lucide-react";

const Header = () => {
  return (
    <header className="mb-2">
      <Card className="flex items-center rounded-none justify-between border-none border-b border-gray-600 p-4">
        <CardHeader>
          <CardTitle>
            <p>TRAMPO-BAR</p>
          </CardTitle>
        </CardHeader>
        <CardContent className="pb-0">
          <Button variant={"secondary"} size={"icon"}>
            <MenuIcon />
          </Button>
        </CardContent>
      </Card>
    </header>
  );
};

export default Header;
