declare module "*.svg?react" {
  import { FC, SVGProps } from "react";
  const ReactComponent: FC<SVGProps<SVGSVGElement>>;
  export default ReactComponent;
}

declare module "*.svg?url" {
  const url: string;
  export default url;
}

declare module "*.svg?raw" {
  const raw: string;
  export default raw;
}

declare module "*.svg" {
  const url: string;
  export default url;
}
