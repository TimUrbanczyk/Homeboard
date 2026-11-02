package com.homeboard.data.DTO;

import com.homeboard.data.Model.Soccer.SoccerMatch;

/** Letztes beendetes und nächstes (oder gerade laufendes) Spiel; beide können null sein. */
public record SoccerOverviewDTO(SoccerMatch last, SoccerMatch next) {}
