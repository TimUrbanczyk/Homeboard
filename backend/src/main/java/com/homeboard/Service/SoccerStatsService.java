package com.homeboard.Service;

import com.homeboard.client.OpenLigaClient;
import com.homeboard.data.DTO.SoccerOverviewDTO;
import com.homeboard.data.Model.Soccer.SoccerMatch;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.Instant;
import java.time.LocalDateTime;
import java.util.Collection;
import java.util.Comparator;
import java.util.function.BinaryOperator;
import java.util.stream.Collectors;

@Service
public class SoccerStatsService {

    private static final Duration MAX_MATCH_DURATION = Duration.ofHours(3);

    private final OpenLigaClient openLigaClient;

    public SoccerStatsService(OpenLigaClient openLigaClient) {
        this.openLigaClient = openLigaClient;
    }

    public SoccerMatch getLastSoccerMatchByName(String name){
        return getOverviewByName(name).last();
    }

    public SoccerOverviewDTO getOverviewByName(String name){
        Collection<SoccerMatch> matches = deduplicate(openLigaClient.getRecentSoccerMatchesByName(name));
        Instant staleBefore = Instant.now().minus(MAX_MATCH_DURATION);

        SoccerMatch last = matches.stream()
                .filter(SoccerMatch::isMatchIsFinished)
                .max(Comparator.comparing(SoccerMatch::getMatchDateTimeUTC))
                .orElse(null);

        SoccerMatch next = matches.stream()
                .filter(m -> !m.isMatchIsFinished())
                .filter(m -> m.getMatchDateTimeUTC().isAfter(staleBefore))
                .min(Comparator.comparing(SoccerMatch::getMatchDateTimeUTC))
                .orElse(null);

        return new SoccerOverviewDTO(last, next);
    }


    private Collection<SoccerMatch> deduplicate(Collection<SoccerMatch> matches){
        BinaryOperator<SoccerMatch> newest = (a, b) ->
                updatedAt(b).isAfter(updatedAt(a)) ? b : a;

        return matches.stream()
                .collect(Collectors.toMap(
                        m -> m.getTeam1().getTeamId() + "-" + m.getTeam2().getTeamId(),
                        m -> m,
                        newest))
                .values();
    }

    private static LocalDateTime updatedAt(SoccerMatch m){
        return m.getLastUpdateDateTime() != null ? m.getLastUpdateDateTime() : LocalDateTime.MIN;
    }
}
