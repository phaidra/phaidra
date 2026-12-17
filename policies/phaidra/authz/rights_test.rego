package phaidra.authz.rights_test

import rego.v1

import data.phaidra.authz.rights

test_faculty_matches_canonical_org_unit if {
	rights.matching_rule with input as {
		"subject": {"org_unit_notations": ["A150"]},
		"resource": {"rights": {"faculty": ["A150"]}},
	}
}

test_department_matches_canonical_org_unit if {
	rights.matching_rule with input as {
		"subject": {"org_unit_notations": ["A150"]},
		"resource": {"rights": {"department": ["A150"]}},
	}
}

test_faculty_matches_legacy_level_two_org_unit if {
	rights.matching_rule with input as {
		"subject": {"org_units_l1": [], "org_units_l2": ["A150"]},
		"resource": {"rights": {"faculty": ["A150"]}},
	}
}

test_department_matches_legacy_level_one_org_unit if {
	rights.matching_rule with input as {
		"subject": {"org_units_l1": ["A150"], "org_units_l2": []},
		"resource": {"rights": {"department": ["A150"]}},
	}
}

test_org_unit_does_not_match_different_notation if {
	not rights.matching_rule with input as {
		"subject": {"org_unit_notations": ["A1652"]},
		"resource": {"rights": {"faculty": ["A150"]}},
	}
}
