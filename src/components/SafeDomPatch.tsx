"use client";

import { useLayoutEffect } from "react";

const PATCH_FLAG = "__scSafeDomPatch";

type PatchablePrototype = typeof Node.prototype & {
  [PATCH_FLAG]?: boolean;
};

function patchOnce() {
  if (typeof Node === "undefined") return;

  const proto = Node.prototype as PatchablePrototype;
  if (proto[PATCH_FLAG]) return;
  proto[PATCH_FLAG] = true;

  const originalRemoveChild = proto.removeChild;
  proto.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return originalRemoveChild.call(this, child) as T;
  };

  const originalInsertBefore = proto.insertBefore;
  proto.insertBefore = function <T extends Node>(
    this: Node,
    newNode: T,
    referenceNode: Node | null,
  ): T {
    if (referenceNode !== null && referenceNode.parentNode !== this) {
      return newNode;
    }
    return originalInsertBefore.call(this, newNode, referenceNode) as T;
  };
}

export default function SafeDomPatch() {
  useLayoutEffect(() => {
    patchOnce();
  }, []);

  return null;
}
