import { Object3DNode } from "@react-three/fiber";
import { Group, Points, Mesh } from "three";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: Object3DNode<Group, typeof Group>;
      points: Object3DNode<Points, typeof Points>;
      mesh: Object3DNode<Mesh, typeof Mesh>;
    }
  }
}
