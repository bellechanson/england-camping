package com.englandcamping.domain;

/**
 * 메인 "캠핑장 소개" 특징 칸에 붙는 그림 목록 (관리자 글/링크 설정 > 소개 탭에서 그림을 눌러 고름). - DB에는 이름(HAMMER
 * 등)만 저장 (SettingKey.FEATURE_1_ICON ~ FEATURE_3_ICON) - 실제 그림(SVG)은
 * templates/fragments/layout.html 의 featureIcon 조각에 이름별로 있음 - 그림을 늘리려면: 여기에 한 줄
 * + featureIcon 조각에 th:case 하나
 */
public enum FeatureIcon {

	HAMMER("망치"), SHOWER("샤워기"), TREES("나무"), WATER("물결"), TENT("텐트"), FIRE("모닥불"), CAR("자동차"), STAR("별"), HEART("하트");

	/** 관리자 화면에 보여 줄 이름 */
	private final String label;

	FeatureIcon(String label) {
		this.label = label;
	}

	public String getLabel() {
		return label;
	}

	/** 목록에 있는 이름인지 (저장할 때 검사) */
	public static boolean isValid(String name) {
		for (FeatureIcon icon : values()) {
			if (icon.name().equals(name)) {
				return true;
			}
		}
		return false;
	}
}