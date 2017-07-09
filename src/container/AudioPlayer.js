import React from 'react';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import * as Actions from '../actions/index';
import styled from 'styled-components/native';

import AudioP from '../components/AudioPlayer';
import perpareReciterSurahsList from '../utils/perpareReciterSurahsList';

const ViewI = styled.View`
  height: 250px;
  width: 100%;
`;

const Text = styled.Text`background: pink;`;

class AudioPlayer extends React.Component {

  render() {
    const { chapters } = this.props;
    const selection = chapters.selection;
    if (selection && selection.chapter) {
      return (
        <ViewI>
          <AudioP
            chapters={perpareReciterSurahsList(
              selection.reciter,
              chapters.chapters,
              selection.chapter
            )}
          />
        </ViewI>
      );
    }
    return false;
  }
}

function mapStateToProps(state) {
  return {
    chapters: state.chapters,
    reciters: state.reciters.reciters,
    main: state.main,
    search: state.search
  };
}

function mapDispatchToProps(dispatch) {
  return { actions: bindActionCreators(Actions, dispatch), dispatch };
}
export default connect(mapStateToProps, mapDispatchToProps)(AudioPlayer);
