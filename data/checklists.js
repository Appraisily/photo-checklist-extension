export const ITEM_TYPES = [
  {
    id: "painting",
    label: "Painting / Framed art",
    items: [
      { id: "front", title: "Full front view", hint: "Take one straight-on photo with the whole work visible." },
      { id: "back", title: "Full back view", hint: "Include labels, wiring, stamps, and framing details." },
      { id: "signature", title: "Signature close-up", hint: "Photograph any signature, initials, or monogram clearly." },
      { id: "frame", title: "Frame corners", hint: "Capture the corner joins and profile of the frame." },
      { id: "labels", title: "Labels or gallery stickers", hint: "Photograph every label separately and close enough to read." },
      { id: "surface", title: "Surface texture detail", hint: "Show craquelure, brushwork, canvas weave, or paint loss." },
      { id: "scale", title: "Scale reference photo", hint: "Add a ruler or measuring tape in one shot." },
      { id: "damage", title: "Damage or repairs", hint: "Capture tears, holes, overpaint, or restoration areas." }
    ]
  },
  {
    id: "object",
    label: "Sculpture / Object",
    items: [
      { id: "front", title: "Front view", hint: "Full object, centered and well lit." },
      { id: "back", title: "Back view", hint: "Show the rear surface and any construction clues." },
      { id: "left", title: "Left side", hint: "Show depth and profile." },
      { id: "right", title: "Right side", hint: "Capture the opposite profile." },
      { id: "base", title: "Base or underside", hint: "Include felt, screws, mold seams, and maker details." },
      { id: "mark", title: "Signature or maker mark", hint: "Take a tight macro if a mark is present." },
      { id: "scale", title: "Scale reference photo", hint: "Include a ruler or an object for size reference." },
      { id: "damage", title: "Damage or repairs", hint: "Highlight chips, cracks, restoration, or surface loss." }
    ]
  },
  {
    id: "furniture",
    label: "Antique furniture",
    items: [
      { id: "front", title: "Full front view", hint: "Show the whole piece straight-on." },
      { id: "side", title: "Full side view", hint: "Capture one full side to show depth and form." },
      { id: "back", title: "Full back view", hint: "Show backboards, fasteners, and construction." },
      { id: "underside", title: "Underside or drawer construction", hint: "Photograph dovetails, joints, bottoms, and interior build." },
      { id: "hardware", title: "Hardware close-up", hint: "Capture pulls, escutcheons, hinges, or locks." },
      { id: "joinery", title: "Joinery detail", hint: "Show dovetails, tenons, pegs, or machine-cut elements." },
      { id: "scale", title: "Scale reference photo", hint: "Include a tape or dimensions tag." },
      { id: "damage", title: "Damage or restoration area", hint: "Highlight replaced parts, repairs, or cracks." }
    ]
  },
  {
    id: "jewelry",
    label: "Jewelry / Watch",
    items: [
      { id: "front", title: "Full front view", hint: "Main face of the piece, sharply focused." },
      { id: "back", title: "Full back view", hint: "Capture the reverse and any clasp or case details." },
      { id: "hallmark", title: "Hallmark close-up", hint: "Photograph stamps inside the shank, clasp, or case." },
      { id: "setting", title: "Stone or setting detail", hint: "Show prongs, bezels, or engravings up close." },
      { id: "clasp", title: "Clasp or interior detail", hint: "Useful for age and construction clues." },
      { id: "scale", title: "Scale reference photo", hint: "Include a ruler, coin, or measurement card." },
      { id: "damage", title: "Damage or repairs", hint: "Show solder seams, bent prongs, or missing stones." },
      { id: "documents", title: "Boxes or paperwork", hint: "Add maker boxes, receipts, or certificates if available." }
    ]
  },
  {
    id: "ceramic",
    label: "Ceramic / Glass",
    items: [
      { id: "full", title: "Full object view", hint: "Capture the whole item in one balanced shot." },
      { id: "rim", title: "Rim detail", hint: "Show decoration, wear, and profile." },
      { id: "base", title: "Base / foot / pontil", hint: "Important for dating and maker clues." },
      { id: "mark", title: "Maker mark or stamp", hint: "Use a close-up with enough light to read it." },
      { id: "surface", title: "Surface detail", hint: "Show glaze, decoration, mold seams, or inclusions." },
      { id: "scale", title: "Scale reference photo", hint: "Include a ruler or tape for size." },
      { id: "damage", title: "Damage or restoration", hint: "Show chips, cracks, crazing, or repaired areas." }
    ]
  },
  {
    id: "paper",
    label: "Paper / Document / Print",
    items: [
      { id: "front", title: "Full front view", hint: "Capture the whole sheet or print straight-on." },
      { id: "back", title: "Full back view", hint: "Useful for labels, stamps, and condition." },
      { id: "signature", title: "Signature or edition close-up", hint: "Include pencil signature, edition, or plate mark." },
      { id: "edges", title: "Edges and margins", hint: "Show trimming, foxing, tears, or staining." },
      { id: "watermark", title: "Watermark or embossing", hint: "If visible, photograph separately with angled light." },
      { id: "texture", title: "Paper texture detail", hint: "Helpful for prints, engravings, or handmade paper." },
      { id: "scale", title: "Scale reference photo", hint: "Include a ruler or dimension marker." },
      { id: "damage", title: "Damage or repairs", hint: "Highlight folds, tears, tape, or backing issues." }
    ]
  },
  {
    id: "other",
    label: "Other collectible",
    items: [
      { id: "front", title: "Full front view", hint: "Show the complete item clearly." },
      { id: "back", title: "Full back view", hint: "Capture the reverse or hidden side." },
      { id: "side", title: "Side angle", hint: "Useful for shape, depth, and construction." },
      { id: "mark", title: "Signature / mark / label", hint: "Photograph any identifying marks up close." },
      { id: "detail", title: "Important detail close-up", hint: "Show the most informative feature clearly." },
      { id: "scale", title: "Scale reference photo", hint: "Include a ruler or tape." },
      { id: "damage", title: "Damage or repairs", hint: "Photograph cracks, chips, missing parts, or restoration." },
      { id: "documents", title: "Documents or provenance", hint: "Add boxes, receipts, or related paperwork if available." }
    ]
  }
];

export const DEFAULT_ITEM_TYPE = ITEM_TYPES[0].id;
