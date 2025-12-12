-- =====================================================
-- AI AGENT KNOWLEDGE BASE TABLE
-- Stores structured location data for voice/chat agents
-- =====================================================

CREATE TABLE IF NOT EXISTS ai_agent_knowledge (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  venue_name TEXT NOT NULL UNIQUE,
  website TEXT NOT NULL,
  collection_name TEXT NOT NULL, -- Qdrant collection name
  
  -- Structured data (JSONB for flexible queries)
  structured_data JSONB NOT NULL DEFAULT '{}',
  
  -- Metadata
  crawled_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  is_active BOOLEAN DEFAULT TRUE,
  
  -- Quick access fields (extracted from JSONB for fast queries)
  location_count INTEGER GENERATED ALWAYS AS ((structured_data->'locations')::jsonb_array_length) STORED,
  
  CONSTRAINT unique_venue_name UNIQUE (venue_name)
);

-- Index for fast lookups
CREATE INDEX idx_ai_knowledge_venue ON ai_agent_knowledge(venue_name);
CREATE INDEX idx_ai_knowledge_collection ON ai_agent_knowledge(collection_name);
CREATE INDEX idx_ai_knowledge_active ON ai_agent_knowledge(is_active) WHERE is_active = TRUE;

-- GIN index for JSONB queries (fast searches in structured_data)
CREATE INDEX idx_ai_knowledge_data ON ai_agent_knowledge USING GIN (structured_data);

-- =====================================================
-- HELPER VIEWS FOR COMMON QUERIES
-- =====================================================

-- View: All locations with key info
CREATE OR REPLACE VIEW ai_agent_locations AS
SELECT 
  venue_name,
  jsonb_array_elements(structured_data->'locations') AS location,
  crawled_at
FROM ai_agent_knowledge
WHERE is_active = TRUE;

-- View: Operating hours for all locations
CREATE OR REPLACE VIEW ai_agent_hours AS
SELECT 
  venue_name,
  (location->>'name') AS location_name,
  (location->>'hours') AS hours,
  (location->>'phone') AS phone
FROM ai_agent_locations;

-- View: Amenities for all locations
CREATE OR REPLACE VIEW ai_agent_amenities AS
SELECT 
  venue_name,
  (location->>'name') AS location_name,
  jsonb_array_elements_text(location->'amenities') AS amenity
FROM ai_agent_locations;

-- View: Contact info for all locations
CREATE OR REPLACE VIEW ai_agent_contacts AS
SELECT 
  venue_name,
  (location->>'name') AS location_name,
  (location->>'phone') AS phone,
  (location->>'email') AS email,
  (location->>'address') AS address
FROM ai_agent_locations;

-- =====================================================
-- SAMPLE QUERIES FOR AI AGENTS
-- =====================================================

-- Query: "What are the hours for Tampa location?"
-- SELECT * FROM ai_agent_hours 
-- WHERE location_name ILIKE '%tampa%';

-- Query: "What amenities does Orlando have?"
-- SELECT amenity FROM ai_agent_amenities 
-- WHERE location_name ILIKE '%orlando%';

-- Query: "What's the phone number for the Tampa location?"
-- SELECT phone FROM ai_agent_contacts 
-- WHERE location_name ILIKE '%tampa%';

-- Query: "Show me all locations"
-- SELECT 
--   venue_name,
--   location->>'name' AS location_name,
--   location->>'address' AS address,
--   location->>'phone' AS phone
-- FROM ai_agent_locations;

-- =====================================================
-- FUNCTION: Query location data for AI agents
-- =====================================================

CREATE OR REPLACE FUNCTION get_location_info(
  p_venue_name TEXT,
  p_location_name TEXT DEFAULT NULL
)
RETURNS JSONB AS $$
DECLARE
  result JSONB;
BEGIN
  -- If specific location requested
  IF p_location_name IS NOT NULL THEN
    SELECT 
      jsonb_build_object(
        'venue_name', venue_name,
        'location', location
      )
    INTO result
    FROM ai_agent_locations
    WHERE venue_name ILIKE p_venue_name
      AND location->>'name' ILIKE '%' || p_location_name || '%'
    LIMIT 1;
  ELSE
    -- Return all locations for venue
    SELECT 
      jsonb_build_object(
        'venue_name', venue_name,
        'locations', jsonb_agg(location)
      )
    INTO result
    FROM ai_agent_locations
    WHERE venue_name ILIKE p_venue_name
    GROUP BY venue_name;
  END IF;
  
  RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Usage:
-- SELECT get_location_info('Five Star Parks', 'Tampa');
-- SELECT get_location_info('Five Star Parks'); -- All locations

-- =====================================================
-- FUNCTION: Search across all knowledge
-- =====================================================

CREATE OR REPLACE FUNCTION search_knowledge(
  p_search_term TEXT
)
RETURNS TABLE (
  venue_name TEXT,
  location_name TEXT,
  match_type TEXT,
  match_value TEXT
) AS $$
BEGIN
  -- Search in hours
  RETURN QUERY
  SELECT 
    h.venue_name,
    h.location_name,
    'hours'::TEXT AS match_type,
    h.hours::TEXT AS match_value
  FROM ai_agent_hours h
  WHERE h.hours::TEXT ILIKE '%' || p_search_term || '%';
  
  -- Search in amenities
  RETURN QUERY
  SELECT 
    a.venue_name,
    a.location_name,
    'amenity'::TEXT AS match_type,
    a.amenity AS match_value
  FROM ai_agent_amenities a
  WHERE a.amenity ILIKE '%' || p_search_term || '%';
  
  -- Search in contacts
  RETURN QUERY
  SELECT 
    c.venue_name,
    c.location_name,
    'contact'::TEXT AS match_type,
    COALESCE(c.phone, c.email, c.address::TEXT) AS match_value
  FROM ai_agent_contacts c
  WHERE c.phone ILIKE '%' || p_search_term || '%'
     OR c.email ILIKE '%' || p_search_term || '%'
     OR c.address::TEXT ILIKE '%' || p_search_term || '%';
END;
$$ LANGUAGE plpgsql;

-- Usage:
-- SELECT * FROM search_knowledge('wifi');
-- SELECT * FROM search_knowledge('9am');
-- SELECT * FROM search_knowledge('813');

COMMENT ON TABLE ai_agent_knowledge IS 'Stores structured location data for AI voice/chat agents. Includes hours, amenities, contact info, policies, etc.';
COMMENT ON COLUMN ai_agent_knowledge.structured_data IS 'JSONB containing all extracted data: locations, global_info, hours, amenities, pricing, policies, events, etc.';
COMMENT ON COLUMN ai_agent_knowledge.collection_name IS 'Qdrant collection name for RAG embeddings (semantic search)';









