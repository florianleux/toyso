import { parse } from 'vue/compiler-sfc'

type Node = {
  tag?: string
  content?: unknown
  props?: { name: string; value?: { content: string } }[]
  children?: Node[]
}

const attribute = (node: Node, name: string) =>
  node.props?.find((prop) => prop.name === name)?.value?.content

// Un texte masqué à une largeur au moins (hidden, md:hidden...) ne compte pas : les lecteurs
// d'écran ne le lisent pas à cette largeur. Pareil pour un média masqué par son style
const isHidden = (node: Node) =>
  /(^|[\s:])hidden(\s|$)/.test(attribute(node, 'class') ?? '') ||
  /visibility:\s*hidden|display:\s*none/.test(attribute(node, 'style') ?? '')

const accessibleName = (node: Node): string =>
  attribute(node, 'aria-label') ??
  attribute(node, 'alt') ??
  (node.children ?? [])
    .filter((child) => !isHidden(child))
    .map((child) => (child.children ? accessibleName(child) : String(child.content ?? '')))
    .join('')
    .trim()

// Liens et boutons, dans l'ordre de la page
const controls = (node: Node): Node[] =>
  node.tag === 'a' || node.tag === 'button' ? [node] : (node.children ?? []).flatMap(controls)

const parseHtml = (html: string) =>
  parse(`<template>${html}</template>`, { templateParseOptions: { comments: false } }).descriptor
    .template!.ast as Node

// Nom de chaque lien et bouton du HTML, tel qu'un lecteur d'écran le lit
export const controlNames = (html: string): string[] =>
  controls(parseHtml(html)).map(accessibleName)

// Nom des liens et boutons qui prennent le focus alors que tout leur contenu est masqué
export const emptyControlNames = (html: string): string[] =>
  controls(parseHtml(html))
    .filter((control) => !isHidden(control) && (control.children ?? []).every(isHidden))
    .map(accessibleName)
