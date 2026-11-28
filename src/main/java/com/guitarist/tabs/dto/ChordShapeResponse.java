package com.guitarist.tabs.dto;

import com.guitarist.tabs.entity.ChordShape;

/**
 * {@code frets} lists strings low E to high e, "x" = muted, e.g. "x32010" for C.
 */
public record ChordShapeResponse(Long id, String name, String instrument, String frets, String fingers) {

    public static ChordShapeResponse from(ChordShape c) {
        return new ChordShapeResponse(c.getId(), c.getName(), c.getInstrument(), c.getFrets(), c.getFingers());
    }
}
